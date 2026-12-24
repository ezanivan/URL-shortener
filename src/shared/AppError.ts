export default class AppError extends Error{
    constructor(public code:string){
        super(code)
    }
}