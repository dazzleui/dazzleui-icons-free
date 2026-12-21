import {createElement} from "react";
import {LinearBusinessPhoneOffice} from "../icons/LinearBusinessPhoneOffice.js";
const styles={linear:LinearBusinessPhoneOffice};
function PhoneOffice({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneOffice};
