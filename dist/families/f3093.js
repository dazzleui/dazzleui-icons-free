import {createElement} from "react";
import {LinearPeopleUserPenAlt} from "../icons/LinearPeopleUserPenAlt.js";
const styles={linear:LinearPeopleUserPenAlt};
function UserPenAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserPenAlt};
