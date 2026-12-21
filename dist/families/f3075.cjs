const {createElement}=require("react");
const {LinearPeoplePortraitUser}=require("../icons/LinearPeoplePortraitUser.cjs");
const styles={linear:LinearPeoplePortraitUser};
function PortraitUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PortraitUser=PortraitUser;
