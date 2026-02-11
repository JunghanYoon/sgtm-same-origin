export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // 1. Check if the request path starts with '/metrics/'
    if (url.pathname.startsWith('/metrics/')) {
      
      // 2. Path Stripping: Remove the '/metrics' prefix
      // Example: '/metrics/healthy' -> '/healthy'
      const proxyPath = url.pathname.replace(/^\/metrics/, '');
      
      // 3. Construct the target URL for the GTM Tagging Server
      const targetUrl = 'https://na-us-sgtm.junghan-fe.com' + proxyPath + url.search;
      
      // 4. Create a new request object with the new URL
      const newRequest = new Request(targetUrl, request);
      
      // 5. Update the Host header to match the tagging server's domain
      newRequest.headers.set('Host', 'na-us-sgtm.junghan-fe.com');
      
      // 6. Forward the request and return the response
      return fetch(newRequest);
    }

    // Pass through all other requests to the original website
    return fetch(request);
  },
};
