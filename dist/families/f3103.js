import {createElement} from "react";
import {LinearPeopleUserRefresh} from "../icons/LinearPeopleUserRefresh.js";
const styles={linear:LinearPeopleUserRefresh};
function UserRefresh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserRefresh};
