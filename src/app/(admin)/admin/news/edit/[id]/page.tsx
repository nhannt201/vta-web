import { notFound } from 'next/navigation';
import NewsEditorTemplate from '@/components/templates/AdminNewsTemplate/NewsEditorTemplate';
import AdminTemplate from '@/components/templates/AdminTemplate';
import { getNewsArticleById } from '@/actions/newsActions';
import { NewsFormData } from '@/components/templates/AdminNewsTemplate/NewsFormTemplate';
import { Metadata } from 'next';

// Type for the page params
type PageParams = {
    id: string;
};

// Generate metadata for the page
export async function generateMetadata(
    { params }: { params: Promise<PageParams> }
): Promise<Metadata> {
    const { id } = await params;

    // Fetch article data
    try {
        const response = await getNewsArticleById(id, { status: 'draft' });
        const article = response?.data;

        if (!article) {
            return {
                title: 'Bài viết không tồn tại - Vietnam Tickets',
            };
        }

        return {
            title: `Chỉnh sửa: ${article.title} - Vietnam Tickets`,
            description: `Chỉnh sửa bài viết "${article.title}" trong hệ thống quản trị nội dung`,
        };
    } catch {
        return {
            title: 'Chỉnh sửa bài viết - Vietnam Tickets',
        };
    }
}

export default async function EditNewsPage({
    params,
}: {
    params: Promise<PageParams>;
}) {
    const { id } = await params;

    // Redirect to create page if no ID is provided
    if (!id) {
        notFound();
    }

    // Fetch article data on the server
    try {
        const response = await getNewsArticleById(id, { status: 'draft' });

        if (!response || !response.data) {
            notFound();
        }

        const article = response.data;        // Format the data for the editor
        const initialData: NewsFormData = {
            title: article.title || '',
            excerpt: article.excerpt || '',
            categoryId: article.category?.documentId?.toString() || '',
            tagIds: article.tags?.map(tag => tag.documentId.toString()) || [],
            isHot: article.isHot || false,
            hideAuthor: article.hideAuthor || false,
            hideImage: article.hideImage || false,
            image: article.image?.url || '',
            imageId: article.image?.id?.toString() || '',
            slug: article.slug || '',
            status: article.publishedAt ? 'published' : 'draft',
            content: article.content || '',
            id: article.documentId ? article.documentId.toString() : undefined,
            createdById: article.createdByUser?.id ? article.createdByUser.id.toString() : undefined
        };

        return (
            <AdminTemplate>
                <NewsEditorTemplate articleId={id} serverArticleData={initialData} />
            </AdminTemplate>
        );
    } catch (error) {
        console.error('Error fetching article:', error);
        notFound();
    }
}
