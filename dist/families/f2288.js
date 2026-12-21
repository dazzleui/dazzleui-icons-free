import {createElement} from "react";
import {LinearCommunicationSendAlt3} from "../icons/LinearCommunicationSendAlt3.js";
const styles={linear:LinearCommunicationSendAlt3};
function SendAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SendAlt3};
