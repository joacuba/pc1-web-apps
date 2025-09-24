import {Presidents} from "../domain/model/president.entity.js";

export class PresidentAssembler {
    static toEntityFromResource(resource) {
        console.log(resource);
        return new Presidents(resource);
    }

    static toEntitiesFromResponse(response) {
        console.log(response.data);
        const presidentsResponse = response.data;
        return presidentsResponse.map((president) => {
            return this.toEntityFromResource(president);
        });
    }
}
