import {createElement} from "react";
import {LinearCommunicationSendAlt} from "../icons/LinearCommunicationSendAlt.js";
const styles={linear:LinearCommunicationSendAlt};
function SendAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SendAlt};
