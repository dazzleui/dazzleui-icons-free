import {createElement} from "react";
import {LinearCommunicationMessageSquareLinesAlt} from "../icons/LinearCommunicationMessageSquareLinesAlt.js";
const styles={linear:LinearCommunicationMessageSquareLinesAlt};
function MessageSquareLinesAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareLinesAlt};
