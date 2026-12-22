export default defineEventHandler((event) => {
    event.context.session = getUserFromAuthCookie(event);
});
