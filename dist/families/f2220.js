import {createElement} from "react";
import {LinearCommunicationMessageCircleLinesAlt} from "../icons/LinearCommunicationMessageCircleLinesAlt.js";
const styles={linear:LinearCommunicationMessageCircleLinesAlt};
function MessageCircleLinesAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleLinesAlt};
