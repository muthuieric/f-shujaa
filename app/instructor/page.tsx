'use client';

import dynamic from 'next/dynamic';

// Quill needs the browser's `document`, so this form can't be rendered on the server.
const CreateCourseForm = dynamic(
    () => import('@/app/components/forms/CreateCourseForm'),
    { ssr: false }
);

const CreateCoursePage = () => <CreateCourseForm />;

export default CreateCoursePage;
