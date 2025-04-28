'use server';

import strapiClient from '@/services/api/strapiClient';
import {
  SingleVirtualFolderResponse,
  VirtualFolderResponse,
} from '@/types/folder';
import { MediaFile, MediaResponse } from '@/types/media';

// Create collection instance once for virtual folders
const virtualFolders = strapiClient.collection('media-virtual-folders');

// Lấy tất cả thư mục ảo
export async function getVirtualFolders() {
  try {
    const response = await virtualFolders.find({
      populate: ['parent', 'children', 'media_files'],
    });
    return response as unknown as VirtualFolderResponse;
  } catch (error) {
    console.error('Error getting virtual folders:', error);
    throw error;
  }
}

// Lấy thư mục ảo theo ID
export async function getVirtualFolder(folderId: string) {
  try {
    const response = await virtualFolders.findOne(folderId, {
      populate: ['parent', 'children', 'media_files'],
    });

    if (response && response.data && typeof response.data === 'object') {
      return {
        data: response.data,
      } as unknown as SingleVirtualFolderResponse;
    }
    throw new Error(`Folder with documentId ${folderId} not found`);
  } catch (error) {
    console.error(`Error getting virtual folder ${folderId}:`, error);
    throw error;
  }
}

// Tạo thư mục ảo mới
export async function createVirtualFolder(
  name: string,
  parentId?: string | null,
) {
  try {
    // Kiểm tra trùng tên với các thư mục cùng cấp

    if (!parentId) {
      return await virtualFolders.create({ name });
    }

    const existingFolders = (await virtualFolders.findOne(
      parentId,
    )) as unknown as SingleVirtualFolderResponse;
    if (!existingFolders.data) {
      return await virtualFolders.create({ name });
    }

    return await virtualFolders.create({
      name,
      parent: existingFolders.data.documentId,
    });
  } catch (error) {
    console.error('Error creating virtual folder:', error);
    throw error;
  }
}

// Đổi tên thư mục ảo
export async function renameVirtualFolder(id: string, name: string) {
  try {
    const folderRes = await getVirtualFolder(id);

    if (!folderRes?.data?.documentId) {
      throw new Error(`Folder with id ${id} not found`);
    }

    return await virtualFolders.update(id, { name });
  } catch (error) {
    console.error(`Error renaming virtual folder ${id}:`, error);
    throw error;
  }
}

// Di chuyển thư mục ảo
export async function moveVirtualFolder(
  id: string,
  newParentId: string | null,
) {
  try {
    // Ngăn di chuyển thư mục vào chính nó hoặc thư mục con của nó
    if (newParentId && newParentId === id) {
      throw new Error('Cannot move folder into itself or its children');
    }

    return await virtualFolders.update(id, {
      parent: newParentId,
    });
  } catch (error) {
    console.error(`Error moving virtual folder ${id}:`, error);
    throw error;
  }
}

// Xóa thư mục ảo
export async function deleteVirtualFolder(id: string) {
  try {
    // Kiểm tra xem thư mục có chứa thư mục con không
    const folder = await getVirtualFolder(id);
    if (folder.data.children && folder.data.children.length > 0) {
      throw new Error(
        'Cannot delete folder with subfolders. Delete subfolders first.',
      );
    }

    return await virtualFolders.delete(id);
  } catch (error) {
    console.error(`Error deleting virtual folder ${id}:`, error);
    throw error;
  }
}

// Thêm file vào thư mục ảo
export async function addFileToVirtualFolder(
  fileId: number,
  folderId: string | null,
) {
  try {
    // Nếu thư mục đích là null (root), chỉ cần xóa liên kết với thư mục hiện tại
    if (folderId === null) {
      // Tìm tất cả thư mục chứa file này
      const foldersRes = (await virtualFolders.find({
        populate: ['media_files'],
      })) as unknown as VirtualFolderResponse;

      // Xóa file khỏi tất cả thư mục
      for (const folder of foldersRes.data) {
        const mediaFiles = folder.media_files || [];
        const hasFile = mediaFiles.some(file => file.id === fileId);

        if (hasFile) {
          const updatedMediaFiles = mediaFiles
            .filter(file => file.id !== fileId)
            .map(file => file.id);

          await virtualFolders.update(folder.documentId, {
            media_files: updatedMediaFiles,
          });
        }
      }

      return { success: true, message: 'File removed from all folders' };
    }

    // Nếu có thư mục đích, thêm file vào thư mục đó
    const folderRes = await getVirtualFolder(folderId);
    const currentFiles = folderRes.data.media_files || [];
    const fileExists = currentFiles.some(file => file.id === fileId);

    if (fileExists) {
      return { success: true, message: 'File already in this folder' };
    }

    // Thêm file vào thư mục
    const updatedMediaFiles = [...currentFiles.map(file => file.id), fileId];

    // Always pass string ID for Strapi update
    return await virtualFolders.update(folderId, {
      media_files: updatedMediaFiles,
    });
  } catch (error) {
    console.error(
      `Error adding file ${fileId} to virtual folder ${folderId}:`,
      error,
    );
    throw error;
  }
}

// Lấy file từ thư mục ảo
export async function getFilesFromVirtualFolder(
  folderId: string | null,
  page = 1,
  pageSize = 20,
  search?: string,
): Promise<MediaResponse> {
  try {
    if (folderId === null) {
      // Lấy tất cả file không thuộc thư mục nào
      // Trước tiên lấy tất cả các file đã được gán cho bất kỳ thư mục nào
      const foldersRes = (await virtualFolders.find({
        populate: ['media_files'],
      })) as unknown as VirtualFolderResponse;

      const filesInFolders = new Set<number>();

      foldersRes.data.forEach(folder => {
        const mediaFiles = folder.media_files || [];
        mediaFiles.forEach(file => {
          filesInFolders.add(file.id);
        });
      });

      // Lấy tất cả file
      const queryParams: {
        sort?: string[];
        filters?: {
          name?: { $containsi?: string };
          $or?: Array<{
            name?: { $containsi: string };
            alternativeText?: { $containsi: string };
            caption?: { $containsi: string };
          }>;
        };
      } = {
        sort: ['createdAt:desc'],
      };

      if (search) {
        queryParams.filters = {
          $or: [
            { name: { $containsi: search } },
            { alternativeText: { $containsi: search } },
            { caption: { $containsi: search } },
          ],
        };
      }

      const allFiles = (await strapiClient.files.find(
        queryParams,
      )) as unknown as MediaFile[];

      // Lọc ra những file không thuộc thư mục nào
      const filesNotInFolders = allFiles.filter(
        file => !filesInFolders.has(file.id),
      );

      // Phân trang
      const total = filesNotInFolders.length;
      const pageCount = Math.ceil(total / pageSize);
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const paginatedFiles = filesNotInFolders.slice(start, end);

      return {
        data: paginatedFiles,
        meta: {
          pagination: {
            page,
            pageSize,
            pageCount,
            total,
          },
        },
      };
    } else {
      // Lấy file từ thư mục cụ thể
      const folderRes = await getVirtualFolder(folderId);
      let mediaFiles = folderRes.data.media_files || [];

      // Nếu có tìm kiếm, lọc theo tên file, caption và alternativeText
      if (search) {
        const searchLower = search.toLowerCase();
        mediaFiles = mediaFiles.filter(
          file =>
            file.name.toLowerCase().includes(searchLower) ||
            (file.caption &&
              file.caption.toLowerCase().includes(searchLower)) ||
            (file.alternativeText &&
              file.alternativeText.toLowerCase().includes(searchLower)),
        );
      }

      // Phân trang
      const total = mediaFiles.length;
      const pageCount = Math.ceil(total / pageSize);
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const paginatedFiles = mediaFiles.slice(start, end);

      return {
        data: paginatedFiles,
        meta: {
          pagination: {
            page,
            pageSize,
            pageCount,
            total,
          },
        },
      };
    }
  } catch (error) {
    console.error(
      `Error getting files from virtual folder ${folderId}:`,
      error,
    );
    throw error;
  }
}
