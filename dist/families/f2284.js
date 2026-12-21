import {createElement} from "react";
import {LinearCommunicationPhone} from "../icons/LinearCommunicationPhone.js";
const styles={linear:LinearCommunicationPhone};
function Phone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Phone};
