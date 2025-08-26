import {modelGetInfosData} from "@views/account/interface/model.ts";

export const InfosField: modelGetInfosData = {
    id: 0,
    name: "",
    username: "",
    access_status: false,
    role: {
        name: "",
        permission: []
    },
    created_at: "",
    old_password: "",
    new_password: "",
    confirm_password: "",
};
