import {PresidentsApi} from "../infrastructure/presidents-api.js";
import {PresidentAssembler} from "../infrastructure/president.assembler.js";
import {reactive} from "vue";

const presidentsApi = new PresidentsApi();

export const catalogStore = reactive({
    presidents: [],
    errors: [],
    loadPresidents(){
        this.errors = [];
        presidentsApi.getPresidents().then(response =>{
            this.presidents = PresidentAssembler.toEntitiesFromResponse(response);
        }).catch(error =>{
            this.errors.push(error);
        })
    }
})