import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function FieldDemo() {
  return (
    <div className="w-full w-full m-30">
      <form className="mx-auto max-w-md">
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Contact Form</FieldLegend>
            <FieldDescription>
              All transactions are secure and encrypted
            </FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                  Name
                </FieldLabel>
                <Input
                    type="text"
                    id="checkout-7j9-card-name-43j"
                    placeholder="Enter your name..."
                    required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                  Email
                </FieldLabel>
                <Input
                    type="email"
                    id="checkout-7j9-card-number-uw1"
                    placeholder="Enter your email..."
                    required
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-optional-comments">
                  Message
                </FieldLabel>
                <Textarea
                  id="checkout-7j9-optional-comments"
                  placeholder="Type your message..."
                  className="resize-none h-[120px]"
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field orientation="horizontal">
            <Button type="submit">Send Message</Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}
