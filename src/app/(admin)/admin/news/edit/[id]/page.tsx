import { notFound } from 'next/navigation';
import NewsEditorTemplate from '@/components/templates/AdminNewsTemplate/NewsEditorTemplate';
import AdminTemplate from '@/components/templates/AdminTemplate';

// import { Metadata } from 'next';

// export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
//     const { id } = params;

//     return {
//         title: `Chỉnh sửa bài viết | Admin`,
//         description: `Chỉnh sửa bài viết với ID: ${id}`,
//     };
// };

export default async function EditNewsPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;

    // Redirect to create page if no ID is provided
    if (!id) {
        notFound();
    }

    return (
        <AdminTemplate>
            <NewsEditorTemplate articleId={id} />
        </AdminTemplate>
    );
}
