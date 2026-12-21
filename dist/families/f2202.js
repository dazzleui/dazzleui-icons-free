import {createElement} from "react";
import {LinearCommunicationMailSearch} from "../icons/LinearCommunicationMailSearch.js";
const styles={linear:LinearCommunicationMailSearch};
function MailSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailSearch};
