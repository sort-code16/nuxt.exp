/**
 * Checks whether two objects have the same own enumerable string-keyed properties
 * and shallowly equal values using Object.is().
 *
 * Nested objects are compared by reference, not by their contents.
 * Supports plain objects and reactive objects (e.g. Vue reactive()).
 *
 * Does not compare prototypes, symbol keys, non-enumerable properties,
 * or internal state of built-in objects (e.g. Date, Map, Set, RegExp).
 *
 * @example
 * isShallowObjectEqual({ name: 'Mike' }, { name: 'Mike' });
 *
 * @example
 * const state = reactive({ name: 'Mike' });
 * isShallowObjectEqual(state, { name: 'Mike' });
 *
 * @example
 * const state = ref({ name: 'Mike' });
 * isShallowObjectEqual(state.value, { name: 'Mike' });
 */
export function isShallowObjectEqual<T extends object>(current: T, target: T): boolean {
    const currentKeys = Object.keys(current) as (keyof T)[];
    const targetKeys = Object.keys(target);

    if (currentKeys.length !== targetKeys.length) return false;

    return currentKeys.every((key) => (
        Object.hasOwn(target, key) && Object.is(current[key], target[key])
    ));
}
