const GIPHY_API_KEY = import.meta.env.VITE_GIPHY_API_KEY || 'dc6zaTOxFJmzC'; // Public beta key for development

export interface GiphyResult {
  id: string;
  url: string;
  title: string;
  images: {
    fixed_height: {
      url: string;
    };
    preview_gif: {
      url: string;
    };
  };
}

export const searchGifs = async (query: string): Promise<GiphyResult[]> => {
  if (!query) return [];
  
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(query)}&limit=12&rating=g`
    );
    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error('Giphy API Error:', error);
    return [];
  }
};
