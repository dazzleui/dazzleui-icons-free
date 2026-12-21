import {createElement} from "react";
import {LinearCommunicationMailStar} from "../icons/LinearCommunicationMailStar.js";
const styles={linear:LinearCommunicationMailStar};
function MailStar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailStar};
