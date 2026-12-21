const {createElement}=require("react");
const {LinearBusinessPhoneIntercom}=require("../icons/LinearBusinessPhoneIntercom.cjs");
const styles={linear:LinearBusinessPhoneIntercom};
function PhoneIntercom({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneIntercom=PhoneIntercom;
