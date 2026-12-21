const {createElement}=require("react");
const {LinearPeopleUserAlt1}=require("../icons/LinearPeopleUserAlt1.cjs");
const styles={linear:LinearPeopleUserAlt1};
function UserAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserAlt1=UserAlt1;
