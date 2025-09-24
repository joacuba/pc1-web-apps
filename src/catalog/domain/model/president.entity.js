export class Presidents {
    constructor({
                    name = "", ordinal = "", yearsInOffice = "",
                    vicePresidents = "", photo = ""
                }) {
        this.name = name;
        this.ordinal = ordinal;
        this.yearsInOffice = yearsInOffice;
        this.vicePresidents = vicePresidents;
        this.photo = photo;
    }
}
