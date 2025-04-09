import React from 'react';
import { NextPage } from 'next';
import SearchTemplate from '@/components/templates/SearchTemplate';
import LayoutWrapper from '@/components/layouts/LayoutWrapper';

const SearchPage: NextPage = () => {
    return <LayoutWrapper><SearchTemplate /></LayoutWrapper>;
};

export default SearchPage;
