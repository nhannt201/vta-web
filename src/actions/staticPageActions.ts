'use server';

import strapiClient from '@/services/api/strapiClient';
import { StaticPageConfig, StaticPageResponse, StaticPageUpdateRequest, PrivacyPolicyTemplate, TermsTemplate, PrivacyPolicyUpdateRequest, TermsUpdateRequest, FlightPageSeoConfig, NewsPageSeoConfig, SearchPageSeoConfig, HomePageSeoConfig, FlightPageSeoUpdateRequest, NewsPageSeoUpdateRequest, SearchPageSeoUpdateRequest, HomePageSeoUpdateRequest } from '@/types/staticPage';
import { getCurrentUser } from '@/utils/authUtils';
import { canManageStaticPages } from '@/utils/roleUtils';

// Create single type instance
const staticPagesSingle = strapiClient.single('static-page');

/**
 * Get the static pages configuration
 */
export async function getStaticPages(): Promise<StaticPageResponse> {
  // Không kiểm tra quyền cho hàm này vì cũng được sử dụng ở frontend
  try {    const response = await staticPagesSingle.find({
      populate: [
        'privacyPolicyThumbnail', 
        'termsThumbnail', 
        'flightPageThumbnail', 
        'newsPageThumbnail', 
        'searchPageThumbnail',
        'heroImage' // Đổi từ homePageThumbnail
      ]
    });
    
    // If no data is returned, create default structure
    if (!response.data) {
      const currentDate = new Date().toISOString();
      
      // Default Privacy Policy template
      const defaultPrivacyPolicy: PrivacyPolicyTemplate = {
        title: 'Chính sách quyền riêng tư',
        description: 'Chính sách quyền riêng tư của chúng tôi',
        keywords: 'quyền riêng tư, chính sách, thông tin cá nhân',
        sections: [
          {
            id: 'section1',
            title: 'Giới thiệu',
            content: 'Nội dung mặc định về giới thiệu chính sách quyền riêng tư.'
          },
          {
            id: 'section2',
            title: 'Thu thập thông tin',
            content: 'Nội dung mặc định về cách chúng tôi thu thập thông tin.'
          },
          {
            id: 'section3',
            title: 'Sử dụng thông tin',
            content: 'Nội dung mặc định về cách chúng tôi sử dụng thông tin.'
          }
        ]
      };
      
      // Default Terms template
      const defaultTerms: TermsTemplate = {
        title: 'Điều khoản dịch vụ',
        description: 'Điều khoản dịch vụ của chúng tôi',
        keywords: 'điều khoản, dịch vụ, quy định',
        sections: [
          {
            id: 'section1',
            title: 'Điều khoản sử dụng',
            content: 'Nội dung mặc định về điều khoản sử dụng.'
          },
          {
            id: 'section2',
            title: 'Điều kiện thanh toán',
            content: 'Nội dung mặc định về điều kiện thanh toán.'
          },
          {
            id: 'section3',
            title: 'Giới hạn trách nhiệm',
            content: 'Nội dung mặc định về giới hạn trách nhiệm.'
          }
        ]
      };      // Default Flight Page SEO config
      const defaultFlightPage: FlightPageSeoConfig = {
        title: 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
        description: 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.',
        keywords: 'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi',
        indexFollow: true,
        defaultOrigin: 'HAN',
        defaultDestination: 'SGN',
        routeTitleFormat: 'Vé máy bay [origin] đi [destination]',
        oneWayText: ' - Một chiều',
        roundTripText: ' - Khứ hồi',
        defaultFlightSearchContent: {
          heroTitle: 'Tìm chuyến bay giá tốt nhất',
          heroDescription: 'So sánh và đặt vé máy bay giá rẻ từ nhiều hãng hàng không uy tín',
          roundTripTabText: 'Khứ hồi',
          oneWayTabText: 'Một chiều',
          features: [
            {
              id: 'feature1',
              title: 'Giá tốt nhất',
              description: 'So sánh giá vé từ nhiều hãng hàng không để tìm giá tốt nhất cho chuyến bay của bạn.',
              iconName: 'Sparkles',
              gradientFrom: 'blue-500',
              gradientTo: 'blue-600'
            },
            {
              id: 'feature2',
              title: 'Đặt vé nhanh chóng',
              description: 'Quy trình đặt vé đơn giản, nhanh chóng giúp bạn tiết kiệm thời gian và công sức.',
              iconName: 'Clock',
              gradientFrom: 'blue-600',
              gradientTo: 'blue-700'
            },
            {
              id: 'feature3',
              title: 'Thanh toán an toàn',
              description: 'Thanh toán an toàn, bảo mật với nhiều phương thức thanh toán khác nhau.',
              iconName: 'CreditCard',
              gradientFrom: 'blue-700',
              gradientTo: 'blue-800'
            }
          ]
        }
      };

      // Default News Page SEO config
      const defaultNewsPage: NewsPageSeoConfig = {
        title: 'Tin tức du lịch - Vietnam Tickets',
        description: 'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
        keywords: 'tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets',
        indexFollow: true,
        postsPerPage: 8
      };

      // Default Search Page SEO config
      const defaultSearchPage: SearchPageSeoConfig = {
        title: 'Tìm kiếm - Vietnam Tickets',
        description: 'Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets',
        keywords: 'tìm kiếm, vé máy bay, khách sạn, tour du lịch',
        indexFollow: false,
        searchResultText: 'Kết quả tìm kiếm cho "[keyword]"'
      };      // Default Home Page SEO config
      const defaultHomePage: HomePageSeoConfig = {
        homePageTitle: '', // Optional - will fall back to site config
        heroTitle: 'Đặt vé máy bay dễ dàng & nhanh chóng',
        heroDescription: 'Tìm và đặt các chuyến bay giá tốt nhất cho chuyến đi của bạn',
        heroBackgroundImage: null,
        heroTextOpacity: 1,
        trustSectionTitle: 'Đối tác du lịch đáng tin cậy của bạn',
        trustSectionSubtitle: 'Tại sao chọn Vietnam Tickets',
        trustStats: [
          { id: '1', label: 'Khách hàng', count: '150K+' },
          { id: '2', label: 'Điểm đến', count: '500+' },
          { id: '3', label: 'Đối tác hàng không', count: '25+' },
          { id: '4', label: 'Năm kinh nghiệm', count: '15+' }
        ],
        globalDestinationContent: {
          subtitle: 'Khám phá thế giới',
          mainTitle: 'KHÁM PHÁ THẾ GIỚI CÙNG VIETNAM TICKETS',
          description: 'Với hơn 500 điểm đến hấp dẫn trên toàn thế giới, Vietnam Tickets mang đến cho bạn những trải nghiệm du lịch tuyệt vời với giá cả phải chăng nhất.',
          buttonText: 'Đặt vé ngay',
          popularSubtitle: 'Điểm đến phổ biến',
          popularTitle: 'Những điểm đến hấp dẫn nhất'
        },
        vnDestinationContent: {
          subtitle: 'Điểm đến nổi bật',
          title: 'Khám phá Việt Nam',
          description: 'Việt Nam với vẻ đẹp thiên nhiên đa dạng và văn hóa phong phú, từ vịnh Hạ Long huyền thoại đến những bãi biển tuyệt đẹp miền Trung và Nam.'
        },
        testimonialsContent: {
          subtitle: 'Đánh giá từ khách hàng',
          title: 'Khách hàng nghĩ gì về chúng tôi?',
          description: 'Khám phá những trải nghiệm thực tế từ hàng nghìn khách hàng đã sử dụng dịch vụ của Vietnam Tickets.',
          statsTitle: 'Đánh giá xuất sắc',
          statsSubtitle: 'Trên 95% khách hàng hài lòng',
          rating: 4.9,
          ratingText: '4.9/5',
          testimonials: [            {
              id: '1',
              name: 'Nguyễn Thị Minh',
              position: 'Product Manager',
              company: 'FPT Software',
              rating: 5,
              comment: 'Vietnam Tickets mang đến trải nghiệm đặt vé máy bay tuyệt vời nhất mà tôi từng có. Giao diện trực quan, thanh toán nhanh chóng và luôn tìm được giá tốt nhất.'
            },
            {
              id: '2',
              name: 'Trần Văn Hùng',
              position: 'Giảng viên',
              company: 'Đại học Bách Khoa',
              rating: 5,
              comment: 'Dịch vụ tuyệt vời, hỗ trợ khách hàng nhiệt tình và chuyên nghiệp. Chuyến du lịch gia đình của chúng tôi thành công rực rỡ.'
            },
            {
              id: '3',
              name: 'Phạm Thị Lan',
              position: 'Marketing Director',
              company: 'Shopee',
              rating: 4,
              comment: 'Tôi đã tiết kiệm được hơn 35% chi phí cho chuyến du lịch châu Âu nhờ đặt combo qua Vietnam Tickets. Dịch vụ hỗ trợ 24/7 thực sự đáng tin cậy.'
            }
          ]
        }
      };
        
      response.data = {
        id: '0',
        documentId: '0',
        privacyPolicy: defaultPrivacyPolicy,
        terms: defaultTerms,
        flightPage: defaultFlightPage,        newsPage: defaultNewsPage,
        searchPage: defaultSearchPage,
        homePage: defaultHomePage,
        privacyPolicyThumbnail: null,
        termsThumbnail: null,        flightPageThumbnail: null,
        newsPageThumbnail: null,
        searchPageThumbnail: null,
        heroImage: null, // Đổi từ homePageThumbnail
        createdAt: currentDate,
        updatedAt: currentDate,
        publishedAt: null
      } as StaticPageConfig;
    }
    
    return response as StaticPageResponse;
  } catch (error) {
    console.error('Error getting static pages configuration:', error);
    throw error;
  }
}

/**
 * Update static pages configuration
 */
export async function updateStaticPages(
  data: StaticPageUpdateRequest
): Promise<{ data: StaticPageConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageStaticPages(user)) {
    throw new Error('Không có quyền quản lý trang tĩnh');
  }
  
  try {    // Create update data as a Record to avoid type issues with the CMS
    const updateData: Record<string, unknown> = {};
    
    // Set Privacy Policy configuration if provided
    if (data.privacyPolicy !== undefined) {
      // If we're updating specific fields within privacyPolicy, 
      // make sure we don't overwrite the entire object
      if (Object.keys(data.privacyPolicy).length > 0) {
        // First get the current config
        const currentConfig = await getStaticPages();
        // Use the proper structure
        const currentPrivacyPolicy = currentConfig.data?.privacyPolicy || {
          title: 'Chính sách quyền riêng tư',
          description: 'Chính sách quyền riêng tư của chúng tôi',
          keywords: 'quyền riêng tư, chính sách, thông tin cá nhân',
          sections: []
        };
          // Then merge with the updates
        // Filter out undefined values to avoid type errors
        const filteredPrivacyPolicy = Object.fromEntries(
          Object.entries(data.privacyPolicy).filter(([, v]) => v !== undefined)
        );
        
        updateData.privacyPolicy = {
          ...currentPrivacyPolicy,
          ...filteredPrivacyPolicy
        };
      } else {
        updateData.privacyPolicy = data.privacyPolicy;
      }
    }
      // Set Terms configuration if provided
    if (data.terms !== undefined) {
      // If we're updating specific fields within terms,
      // make sure we don't overwrite the entire object
      if (Object.keys(data.terms).length > 0) {
        // First get the current config
        const currentConfig = await getStaticPages();
        // Get current terms
        const currentTerms = currentConfig.data?.terms || {
          title: 'Điều khoản dịch vụ',
          description: 'Điều khoản dịch vụ của chúng tôi',
          keywords: 'điều khoản, dịch vụ, quy định',
          sections: []
        };
          // Then merge with the updates
        // Filter out undefined values to avoid type errors
        const filteredTerms = Object.fromEntries(
          Object.entries(data.terms).filter(([, v]) => v !== undefined)
        );
        
        updateData.terms = {
          ...currentTerms,
          ...filteredTerms
        };
      } else {
        updateData.terms = data.terms;
      }
    }    // Set Flight Page configuration if provided
    if (data.flightPage !== undefined) {
      if (Object.keys(data.flightPage).length > 0) {
        const currentConfig = await getStaticPages();
        const currentFlightPage = currentConfig.data?.flightPage || {
          title: 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
          description: 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.',
          keywords: 'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi',
          indexFollow: true,
          defaultOrigin: 'HAN',
          defaultDestination: 'SGN',
          routeTitleFormat: 'Vé máy bay [origin] đi [destination]',
          oneWayText: ' - Một chiều',
          roundTripText: ' - Khứ hồi',
          defaultFlightSearchContent: {
            heroTitle: 'Tìm chuyến bay giá tốt nhất',
            heroDescription: 'So sánh và đặt vé máy bay giá rẻ từ nhiều hãng hàng không uy tín',
            roundTripTabText: 'Khứ hồi',
            oneWayTabText: 'Một chiều',
            features: [
              {
                id: 'feature1',
                title: 'Giá tốt nhất',
                description: 'So sánh giá vé từ nhiều hãng hàng không để tìm giá tốt nhất cho chuyến bay của bạn.',
                iconName: 'Sparkles',
                gradientFrom: 'blue-500',
                gradientTo: 'blue-600'
              },
              {
                id: 'feature2',
                title: 'Đặt vé nhanh chóng',
                description: 'Quy trình đặt vé đơn giản, nhanh chóng giúp bạn tiết kiệm thời gian và công sức.',
                iconName: 'Clock',
                gradientFrom: 'blue-600',
                gradientTo: 'blue-700'
              },
              {
                id: 'feature3',
                title: 'Thanh toán an toàn',
                description: 'Thanh toán an toàn, bảo mật với nhiều phương thức thanh toán khác nhau.',
                iconName: 'CreditCard',
                gradientFrom: 'blue-700',
                gradientTo: 'blue-800'
              }
            ]
          }
        };

        const filteredFlightPage = Object.fromEntries(
          Object.entries(data.flightPage).filter(([, v]) => v !== undefined)
        );
        
        updateData.flightPage = {
          ...currentFlightPage,
          ...filteredFlightPage
        };
      } else {
        updateData.flightPage = data.flightPage;
      }
    }

    // Set News Page configuration if provided
    if (data.newsPage !== undefined) {
      if (Object.keys(data.newsPage).length > 0) {
        const currentConfig = await getStaticPages();
        const currentNewsPage = currentConfig.data?.newsPage || {
          title: 'Tin tức du lịch - Vietnam Tickets',
          description: 'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
          keywords: 'tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets',
          indexFollow: true,
          postsPerPage: 8
        };

        const filteredNewsPage = Object.fromEntries(
          Object.entries(data.newsPage).filter(([, v]) => v !== undefined)
        );
        
        updateData.newsPage = {
          ...currentNewsPage,
          ...filteredNewsPage
        };
      } else {
        updateData.newsPage = data.newsPage;
      }
    }

    // Set Search Page configuration if provided
    if (data.searchPage !== undefined) {
      if (Object.keys(data.searchPage).length > 0) {
        const currentConfig = await getStaticPages();
        const currentSearchPage = currentConfig.data?.searchPage || {
          title: 'Tìm kiếm - Vietnam Tickets',
          description: 'Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets',
          keywords: 'tìm kiếm, vé máy bay, khách sạn, tour du lịch',
          indexFollow: false
        };

        const filteredSearchPage = Object.fromEntries(
          Object.entries(data.searchPage).filter(([, v]) => v !== undefined)
        );
        
        updateData.searchPage = {
          ...currentSearchPage,
          ...filteredSearchPage
        };
      } else {
        updateData.searchPage = data.searchPage;
      }
    }

    // Set Home Page configuration if provided
    if (data.homePage !== undefined) {
      if (Object.keys(data.homePage).length > 0) {
        const currentConfig = await getStaticPages();
        const currentHomePage = currentConfig.data?.homePage || {
          title: 'Vietnam Tickets - Đặt vé máy bay, khách sạn & tour du lịch',
          description: 'Đặt vé máy bay giá rẻ, khách sạn và tour du lịch tại Vietnam Tickets. Tìm kiếm và so sánh giá từ hàng trăm đối tác.',
          keywords: 'vé máy bay, đặt vé, tour du lịch, khách sạn, Vietnam Tickets',
          indexFollow: true,
          heroTitle: 'Đặt vé máy bay dễ dàng & nhanh chóng',
          heroDescription: 'Tìm và đặt các chuyến bay giá tốt nhất cho chuyến đi của bạn',
          heroBackgroundImage: null,
          heroTextOpacity: 1,
          trustSectionTitle: 'Đối tác du lịch đáng tin cậy của bạn',
          trustSectionSubtitle: 'Tại sao chọn Vietnam Tickets',
          trustStats: [
            { id: '1', label: 'Khách hàng', count: '150K+' },
            { id: '2', label: 'Điểm đến', count: '500+' },
            { id: '3', label: 'Đối tác hàng không', count: '25+' },
            { id: '4', label: 'Năm kinh nghiệm', count: '15+' }
          ]
        };

        const filteredHomePage = Object.fromEntries(
          Object.entries(data.homePage).filter(([, v]) => v !== undefined)
        );
        
        updateData.homePage = {
          ...currentHomePage,
          ...filteredHomePage
        };
      } else {
        updateData.homePage = data.homePage;
      }
    }
    
    // Handle privacy policy thumbnail if provided
    if (data.privacyPolicyThumbnail !== undefined) {
      updateData.privacyPolicyThumbnail = data.privacyPolicyThumbnail;
    }
    
    // Handle terms thumbnail if provided
    if (data.termsThumbnail !== undefined) {
      updateData.termsThumbnail = data.termsThumbnail;
    }

    // Handle flight page thumbnail if provided
    if (data.flightPageThumbnail !== undefined) {
      updateData.flightPageThumbnail = data.flightPageThumbnail;
    }

    // Handle news page thumbnail if provided
    if (data.newsPageThumbnail !== undefined) {
      updateData.newsPageThumbnail = data.newsPageThumbnail;
    }

    // Handle search page thumbnail if provided
    if (data.searchPageThumbnail !== undefined) {
      updateData.searchPageThumbnail = data.searchPageThumbnail;
    }    // Handle hero image (formerly homePageThumbnail) if provided
    if (data.heroImage !== undefined) {
      updateData.heroImage = data.heroImage;
    }
    
    try {
      // Make the update request and handle the response
      const response = await staticPagesSingle.update(updateData);
      
      // Properly type the response data for client consumption
      return {
        data: response.data as StaticPageConfig
      };
    } catch (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error updating static pages configuration:', error);
    throw error;
  }
}

/**
 * Update the privacy policy configuration
 */
export async function updatePrivacyPolicy(
  privacyPolicy: PrivacyPolicyUpdateRequest
): Promise<{ data: StaticPageConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageStaticPages(user)) {
    throw new Error('Không có quyền quản lý chính sách quyền riêng tư');
  }
  
  try {
    return await updateStaticPages({ privacyPolicy } );
  } catch (error) {
    console.error('Error updating privacy policy configuration:', error);
    throw error;
  }
}

/**
 * Update the terms of service configuration
 */
export async function updateTerms(
  terms: TermsUpdateRequest
): Promise<{ data: StaticPageConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageStaticPages(user)) {
    throw new Error('Không có quyền quản lý điều khoản dịch vụ');
  }
  
  try {
    return await updateStaticPages({ terms });
  } catch (error) {
    console.error('Error updating terms configuration:', error);
    throw error;
  }
}

/**
 * Update the flight page SEO configuration
 */
export async function updateFlightPageSeo(
  flightPage: FlightPageSeoUpdateRequest
): Promise<{ data: StaticPageConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageStaticPages(user)) {
    throw new Error('Không có quyền quản lý trang tĩnh');
  }
  
  try {
    return await updateStaticPages({ flightPage });
  } catch (error) {
    console.error('Error updating flight page configuration:', error);
    throw error;
  }
}

/**
 * Update the news page SEO configuration
 */
export async function updateNewsPageSeo(
  newsPage: NewsPageSeoUpdateRequest
): Promise<{ data: StaticPageConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageStaticPages(user)) {
    throw new Error('Không có quyền quản lý trang tĩnh');
  }
  
  try {
    return await updateStaticPages({ newsPage });
  } catch (error) {
    console.error('Error updating news page configuration:', error);
    throw error;
  }
}

/**
 * Update the search page SEO configuration
 */
export async function updateSearchPageSeo(
  searchPage: SearchPageSeoUpdateRequest
): Promise<{ data: StaticPageConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageStaticPages(user)) {
    throw new Error('Không có quyền quản lý trang tĩnh');
  }
  
  try {
    return await updateStaticPages({ searchPage });
  } catch (error) {
    console.error('Error updating search page configuration:', error);
    throw error;
  }
}

/**
 * Update the home page SEO configuration
 */
export async function updateHomePageSeo(
  homePage: HomePageSeoUpdateRequest
): Promise<{ data: StaticPageConfig }> {
  // Check permissions
  const user = await getCurrentUser();
  if (!user || !canManageStaticPages(user)) {
    throw new Error('Không có quyền quản lý trang chủ');
  }
  
  try {
    return await updateStaticPages({ homePage });
  } catch (error) {
    console.error('Error updating home page configuration:', error);
    throw error;
  }
}

/**
 * Update the privacy policy configuration and thumbnail image in a single request
 */
export async function updatePrivacyPolicyWithThumbnail(
  privacyPolicy: PrivacyPolicyUpdateRequest,
  thumbnailId?: number | null
): Promise<{ data: StaticPageConfig }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new Error('User not authenticated');
    }

    // Check if user has permission to manage static pages
    if (!canManageStaticPages(currentUser)) {
      throw new Error('You do not have permission to update static pages configuration');
    }
    
    const updateData: Record<string, unknown> = {};
    
    // First get the current config
    const currentConfig = await getStaticPages();
    const currentPrivacyPolicy = currentConfig.data?.privacyPolicy || {
      title: 'Chính sách quyền riêng tư',
      description: 'Chính sách quyền riêng tư của chúng tôi',
      keywords: 'quyền riêng tư, chính sách, thông tin cá nhân',
      sections: []
    };
    
    // Add privacy policy config if provided
    updateData.privacyPolicy = {
      ...currentPrivacyPolicy,
      ...privacyPolicy
    };
      // Add thumbnail if provided in params (undefined = don't update, null = remove thumbnail)
    if (thumbnailId !== undefined) {
      updateData.privacyPolicyThumbnail = thumbnailId;
    }
    
    // Update the static pages configuration with a single API call
    const response = await staticPagesSingle.update(updateData);    
    return {
      data: response.data as StaticPageConfig
    };
  } catch (error) {
    console.error('Error updating privacy policy configuration and thumbnail:', error);
    throw error;
  }
}

/**
 * Update the terms configuration and thumbnail image in a single request
 */
export async function updateTermsWithThumbnail(
  terms: TermsUpdateRequest,
  thumbnailId?: number | null
): Promise<{ data: StaticPageConfig }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new Error('User not authenticated');
    }

    // Check if user has permission to manage static pages
    if (!canManageStaticPages(currentUser)) {
      throw new Error('You do not have permission to update static pages configuration');
    }
    
    const updateData: Record<string, unknown> = {};
    
    // First get the current config
    const currentConfig = await getStaticPages();
    const currentTerms = currentConfig.data?.terms || {
      title: 'Điều khoản dịch vụ',
      description: 'Điều khoản dịch vụ của chúng tôi',
      keywords: 'điều khoản, dịch vụ, quy định',
      sections: []
    };
    
    // Add terms config if provided
    updateData.terms = {
      ...currentTerms,
      ...terms
    };
      // Add thumbnail if provided in params (undefined = don't update, null = remove thumbnail)
    if (thumbnailId !== undefined) {
      updateData.termsThumbnail = thumbnailId;
    }
    
    // Update the static pages configuration with a single API call
    const response = await staticPagesSingle.update(updateData);    
    return {
      data: response.data as StaticPageConfig
    };
  } catch (error) {
    console.error('Error updating terms configuration and thumbnail:', error);
    throw error;
  }
}

/**
 * Update the flight page configuration and thumbnail image in a single request
 */
export async function updateFlightPageWithThumbnail(
  flightPage: FlightPageSeoUpdateRequest,
  thumbnailId?: number | null
): Promise<{ data: StaticPageConfig }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new Error('User not authenticated');
    }

    // Check if user has permission to manage static pages
    if (!canManageStaticPages(currentUser)) {
      throw new Error('You do not have permission to update static pages configuration');
    }
    
    const updateData: Record<string, unknown> = {};
      // First get the current config
    const currentConfig = await getStaticPages();
    const currentFlightPage = currentConfig.data?.flightPage || {
      title: 'Vé máy bay - Tìm kiếm và đặt vé máy bay giá rẻ',
      description: 'Tìm vé máy bay giá rẻ, so sánh giá vé các hãng. Đặt vé nhanh chóng và tiện lợi tại Vietnam Tickets.',
      keywords: 'vé máy bay, vé máy bay giá rẻ, đặt vé máy bay, mua vé máy bay, vé máy bay khuyến mãi',
      indexFollow: true,
      defaultOrigin: 'HAN',
      defaultDestination: 'SGN',
      routeTitleFormat: 'Vé máy bay [origin] đi [destination]',
      oneWayText: ' - Một chiều',
      roundTripText: ' - Khứ hồi',
      defaultFlightSearchContent: {
        heroTitle: 'Tìm chuyến bay giá tốt nhất',
        heroDescription: 'So sánh và đặt vé máy bay giá rẻ từ nhiều hãng hàng không uy tín',
        roundTripTabText: 'Khứ hồi',
        oneWayTabText: 'Một chiều',
        features: [
          {
            id: 'feature1',
            title: 'Giá tốt nhất',
            description: 'So sánh giá vé từ nhiều hãng hàng không để tìm giá tốt nhất cho chuyến bay của bạn.',
            iconName: 'Sparkles',
            gradientFrom: 'blue-500',
            gradientTo: 'blue-600'
          },
          {
            id: 'feature2',
            title: 'Đặt vé nhanh chóng',
            description: 'Quy trình đặt vé đơn giản, nhanh chóng giúp bạn tiết kiệm thời gian và công sức.',
            iconName: 'Clock',
            gradientFrom: 'blue-600',
            gradientTo: 'blue-700'
          },
          {
            id: 'feature3',
            title: 'Thanh toán an toàn',
            description: 'Thanh toán an toàn, bảo mật với nhiều phương thức thanh toán khác nhau.',
            iconName: 'CreditCard',
            gradientFrom: 'blue-700',
            gradientTo: 'blue-800'
          }
        ]
      }
    };
    
    // Add flight page config if provided
    updateData.flightPage = {
      ...currentFlightPage,
      ...flightPage
    };
    
    // Add thumbnail if provided in params (undefined = don't update, null = remove thumbnail)
    if (thumbnailId !== undefined) {
      updateData.flightPageThumbnail = thumbnailId;
    }
    
    // Update the static pages configuration with a single API call
    const response = await staticPagesSingle.update(updateData);    
    return {
      data: response.data as StaticPageConfig
    };
  } catch (error) {
    console.error('Error updating flight page configuration and thumbnail:', error);
    throw error;
  }
}

/**
 * Update the news page configuration and thumbnail image in a single request
 */
export async function updateNewsPageWithThumbnail(
  newsPage: NewsPageSeoUpdateRequest,
  thumbnailId?: number | null
): Promise<{ data: StaticPageConfig }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new Error('User not authenticated');
    }

    // Check if user has permission to manage static pages
    if (!canManageStaticPages(currentUser)) {
      throw new Error('You do not have permission to update static pages configuration');
    }
    
    const updateData: Record<string, unknown> = {};
    
    // First get the current config
    const currentConfig = await getStaticPages();
    const currentNewsPage = currentConfig.data?.newsPage || {
      title: 'Tin tức du lịch - Vietnam Tickets',
      description: 'Cập nhật tin tức, cẩm nang và hướng dẫn du lịch mới nhất từ Vietnam Tickets.',
      keywords: 'tin tức, du lịch, cẩm nang du lịch, Vietnam Tickets',
      indexFollow: true,
      postsPerPage: 8
    };
    
    // Add news page config if provided
    updateData.newsPage = {
      ...currentNewsPage,
      ...newsPage
    };
    
    // Add thumbnail if provided in params (undefined = don't update, null = remove thumbnail)
    if (thumbnailId !== undefined) {
      updateData.newsPageThumbnail = thumbnailId;
    }
    
    // Update the static pages configuration with a single API call
    const response = await staticPagesSingle.update(updateData);    
    return {
      data: response.data as StaticPageConfig
    };
  } catch (error) {
    console.error('Error updating news page configuration and thumbnail:', error);
    throw error;
  }
}

/**
 * Update the search page configuration and thumbnail image in a single request
 */
export async function updateSearchPageWithThumbnail(
  searchPage: SearchPageSeoUpdateRequest,
  thumbnailId?: number | null
): Promise<{ data: StaticPageConfig }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new Error('User not authenticated');
    }

    // Check if user has permission to manage static pages
    if (!canManageStaticPages(currentUser)) {
      throw new Error('You do not have permission to update static pages configuration');
    }
    
    const updateData: Record<string, unknown> = {};
    
    // First get the current config
    const currentConfig = await getStaticPages();
    const currentSearchPage = currentConfig.data?.searchPage || {
      title: 'Tìm kiếm - Vietnam Tickets',
      description: 'Tìm kiếm vé máy bay, khách sạn, tour du lịch tại Vietnam Tickets',
      keywords: 'tìm kiếm, vé máy bay, khách sạn, tour du lịch',
      indexFollow: false,
      searchResultText: 'Kết quả tìm kiếm cho "[keyword]"'
    };
    
    // Add search page config if provided
    updateData.searchPage = {
      ...currentSearchPage,
      ...searchPage
    };
    
    // Add thumbnail if provided in params (undefined = don't update, null = remove thumbnail)
    if (thumbnailId !== undefined) {
      updateData.searchPageThumbnail = thumbnailId;
    }
    
    // Update the static pages configuration with a single API call
    const response = await staticPagesSingle.update(updateData);    
    return {
      data: response.data as StaticPageConfig
    };
  } catch (error) {
    console.error('Error updating search page configuration and thumbnail:', error);
    throw error;
  }
}

/**
 * Update the home page configuration and thumbnail image in a single request
 */
export async function updateHomePageWithThumbnail(
  homePage: HomePageSeoUpdateRequest,
  thumbnailId?: number | null
): Promise<{ data: StaticPageConfig }> {
  try {
    // Get current user from auth context
    const currentUser = await getCurrentUser();
    const userId = currentUser?.id;

    // Check if user exists
    if (!currentUser || !userId) {
      throw new Error('User not authenticated');
    }

    // Check if user has permission to manage static pages
    if (!canManageStaticPages(currentUser)) {
      throw new Error('Không có quyền quản lý trang chủ');
    }
    
    const updateData: Record<string, unknown> = {};
      // First get the current config
    const currentConfig = await getStaticPages();
    const currentHomePage = currentConfig.data?.homePage || {
      title: 'Vietnam Tickets - Đặt vé máy bay, khách sạn & tour du lịch',
      description: 'Đặt vé máy bay giá rẻ, khách sạn và tour du lịch tại Vietnam Tickets. Tìm kiếm và so sánh giá từ hàng trăm đối tác.',
      keywords: 'vé máy bay, đặt vé, tour du lịch, khách sạn, Vietnam Tickets',
      indexFollow: true,
      heroTitle: 'Đặt vé máy bay dễ dàng & nhanh chóng',
      heroDescription: 'Tìm và đặt các chuyến bay giá tốt nhất cho chuyến đi của bạn',
      heroBackgroundImage: null,
      heroTextOpacity: 1,
      trustSectionTitle: 'Đối tác du lịch đáng tin cậy của bạn',
      trustSectionSubtitle: 'Tại sao chọn Vietnam Tickets',
      trustStats: [
        { id: '1', label: 'Khách hàng', count: '150K+' },
        { id: '2', label: 'Điểm đến', count: '500+' },
        { id: '3', label: 'Đối tác hàng không', count: '25+' },
        { id: '4', label: 'Năm kinh nghiệm', count: '15+' }
      ],
      globalDestinationContent: {
        subtitle: 'Khám phá thế giới',
        mainTitle: 'KHÁM PHÁ THẾ GIỚI CÙNG VIETNAM TICKETS',
        description: 'Với hơn 500 điểm đến hấp dẫn trên toàn thế giới, chúng tôi mang đến cho bạn những trải nghiệm du lịch tuyệt vời nhất với giá cả phải chăng.',
        buttonText: 'Đặt vé ngay',
        popularSubtitle: 'Điểm đến phổ biến',
        popularTitle: 'ĐIỂM ĐẾN HOT NHẤT'
      },
      vnDestinationContent: {
        subtitle: 'Điểm đến nổi bật',
        title: 'Du lịch Việt Nam',
        description: 'Việt Nam với vẻ đẹp thiên nhiên đa dạng, văn hóa phong phú và ẩm thực đặc sắc đang chờ đón bạn khám phá.'
      },
      testimonialsContent: {
        subtitle: 'Đánh giá từ khách hàng',
        title: 'Khách hàng nghĩ gì về chúng tôi?',
        description: 'Khám phá những trải nghiệm thực tế và đánh giá chân thật từ hàng nghìn khách hàng đã sử dụng dịch vụ của chúng tôi.',
        statsTitle: 'Đánh giá xuất sắc',
        statsSubtitle: 'Trên 95% khách hàng hài lòng',
        rating: 4.9,
        ratingText: '4.9/5'
      }
    };
    
    // Add home page config if provided
    updateData.homePage = {
      ...currentHomePage,
      ...homePage
    };
      // Add hero image if provided in params (undefined = don't update, null = remove image)
    if (thumbnailId !== undefined) {
      updateData.heroImage = thumbnailId;
    }
    
    // Update the static pages configuration with a single API call
    const response = await staticPagesSingle.update(updateData);    
    return {
      data: response.data as StaticPageConfig
    };
  } catch (error) {
    console.error('Error updating home page configuration and thumbnail:', error);
    throw error;
  }
}
