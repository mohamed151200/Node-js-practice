class User {
    protected password: string;
    private _age: number = 0;

    constructor(
        public id: number,
        public name: string,
        public email: string,
        public phone: string,
        age: number,
        password: string,
        public noteBooks :NoteBook[]=[]
    ) {
        this.age = age;
        this.password = password;
    }

    set age(value: number) {
        if (value >= 18 && value <= 60)
            this._age = value;
        else
            throw new Error("Age must be between 18 and 60");
    }

    get age(): number {
        return this._age;
    }

    displayInfo(): void {
        console.log(this);
    }
}

 const user = new User(1, "Mohamed", "test@test.com", "123", 25, "123");

user.displayInfo();

//====================================================================


class Admin extends User {
constructor(
        id: number,
        name: string,
        email: string,
        phone: string,
        age: number,
        password: string,
        noteBooks :NoteBook[]=[]
){
    super(id,name,email,phone,age,password,noteBooks)
}
 manageNotes(){}
}

//====================================================================

class Note {
    public id: number;
    private title: string;
    private content: string;
    private author:User
    private userId: number;

    constructor(
        id: number,
        title: string,
        content: string,
        author:User

    ) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = author.id;
        this.author=author
    }

    getTitle(): string {
        return this.title;
    }

    getContent(): string {
        return this.content;
    }

    preview(): void {
        console.log(this.title, this.content);
    }
}
//====================================================================

class NoteBook {
    public notes: Note[] = []
    constructor() { }

    addNote(id: number,
        title: string,
        content: string,
        author: User): void {
        const note = new Note(id, title, content, author)
        this.notes.push(note)
    }
    removeNote(noteId:number):boolean{
        const index = this.notes.findIndex((note) => note.id === noteId);
        if(index === -1 )
            return false
        this.notes.splice(index,1)
        return true
    }
}
//==========================Generics==========================================

class Storage<T>{
    constructor(public data:T[]){}

    addItem(item:T):void{
        this.data.push(item)
    }
    removeItem(item:T):boolean{
        const index = this.data.indexOf(item)
        if(index === -1)
            return false 
        this.data.splice(index,1)
        return true

    }
    getItems(): T[] {
    return this.data;
}   
}