import {createElement} from "react";
import {LinearCommunicationPhoneSlashAlt} from "../icons/LinearCommunicationPhoneSlashAlt.js";
const styles={linear:LinearCommunicationPhoneSlashAlt};
function PhoneSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneSlashAlt};
