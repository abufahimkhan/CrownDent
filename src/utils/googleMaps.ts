export const getGoogleMapsDirectionsUrl = (placeId: string, destination: string) => {
  const params = new URLSearchParams({
    api: '1',
    destination,
  });

  if (placeId.trim()) {
    params.set('destination_place_id', placeId);
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
};
