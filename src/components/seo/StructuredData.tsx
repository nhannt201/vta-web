import { PageSchema } from '@/types/schema';

interface StructuredDataProps {
    schemas: PageSchema[];
}

export default function StructuredData({ schemas }: StructuredDataProps) {
    if (!schemas || schemas.length === 0) {
        return null;
    }

    return (
        <>
            {schemas.map((schema, index) => (
                <script
                    key={index}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schema, null, 0)
                    }}
                />
            ))}
        </>
    );
}
