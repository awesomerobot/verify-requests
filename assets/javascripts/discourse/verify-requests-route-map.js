export default {
  resource: 'admin.plugins',
  path: '/admin/plugins',
  map() {
    this.route('verify-requests', { path: '/verify-requests' });
  },
};