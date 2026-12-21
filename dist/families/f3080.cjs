const {createElement}=require("react");
const {LinearPeopleUserBlockAlt1}=require("../icons/LinearPeopleUserBlockAlt1.cjs");
const styles={linear:LinearPeopleUserBlockAlt1};
function UserBlockAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserBlockAlt1=UserBlockAlt1;
