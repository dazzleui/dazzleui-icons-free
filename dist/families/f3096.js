import {createElement} from "react";
import {LinearPeopleUserPlusAlt} from "../icons/LinearPeopleUserPlusAlt.js";
const styles={linear:LinearPeopleUserPlusAlt};
function UserPlusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserPlusAlt};
