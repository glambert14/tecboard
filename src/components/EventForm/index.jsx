import './event-form.styles.css';
import { FormTitle } from "../FormTitle";
import { InputField } from "../InputField";
import { Label } from "../Label";
import { FormRow } from "../FormRow";
import { Button } from '../Button';
import { DropdownList } from '../DropdownList';

export function EventForm({ themes, whenSubmitting }) {

  function handleForm(formData) {
    console.log('opa, tá na hora de criar um novo evento', formData)
    const event = {
      image: formData.get('eventImage'),
      theme: themes.find(function (item) {
        return item.id == formData.get('eventTheme')
      }),
      date: new Date(formData.get('eventDate')),
      title: formData.get('eventName')
    }
    whenSubmitting(event)
  }

  return (
    <form className='event-form' action={handleForm}>
      <FormTitle text="Preencha para criar um evento:" />
      <div className='fields'>
        <FormRow>
          <Label htmlFor="eventName">Qual o nome do evento?</Label>
          <InputField type="text" id="eventName" placeholder='Summer dev hits' name="eventName" />
        </FormRow>
        <FormRow>
          <Label htmlFor="eventImage">Qual o endereço da imagem de capa?</Label>
          <InputField type="text" id="eventImage" placeholder='http://...' name="eventImage" />
        </FormRow>
        <FormRow>
          <Label htmlFor="eventDate">Data do evento</Label>
          <InputField type="date" id="eventDate" placeholder='XX/XX/XXXX' name="eventDate" />
        </FormRow>
        <FormRow>
          <Label htmlFor="eventTheme">Tema do evento</Label>
          <DropdownList id="eventTheme" name="eventTheme" items={themes} />
        </FormRow>
        <div className='actions'>
          <Button>Criar evento</Button>
        </div>
      </div>
    </form>
  )
}