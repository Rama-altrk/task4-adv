export interface SignUpInterface{
    first_name : string
    last_name : string
    user_name : string
    email : string
    password : string
    password_confirmation : string
    profile_image : File | null
}

export interface SignInInterface{
    email : string
    password : string
}

export interface MobileInterface{
    created_at : string
    id : number
    image : string
    name : string
    price : string
    updated_at : string
}