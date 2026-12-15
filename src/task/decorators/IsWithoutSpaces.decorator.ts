import { registerDecorator } from "class-validator"

export function IsWithoutSpaces() {
  return function(object: object, propertyName: string){
    registerDecorator({
      name: 'IsWithoutSpaces',
      target: object.constructor,
      propertyName: propertyName,
      validator: {
        validate(value: any){
          return typeof value === 'string' && !/\s/.test(value)
        },
        defaultMessage() {
          return 'Строка содержит проебелы'
        }
      }
    })
  }
}