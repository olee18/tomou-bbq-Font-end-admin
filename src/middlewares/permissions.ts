// Ensure modelGetInfosRole is correctly defined and imported
// Assuming it has a "permission" field of type string

export const usePermission = (): ((myPermission: string[], input: string[]) => boolean) => {
    return (myPermission: string[], input: string[]): boolean => {
        try {
            for (let i = 0; i < input.length; i++) {
                const check = myPermission.some(item => item === input[i]);
                if (check) {
                    return true;
                }
            }
            return false;
        } catch (err: any) {
            console.error(err);
            return false;
        }
    };
};
