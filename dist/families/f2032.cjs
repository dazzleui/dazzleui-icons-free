const {createElement}=require("react");
const {LinearBusinessPhoneOffice}=require("../icons/LinearBusinessPhoneOffice.cjs");
const styles={linear:LinearBusinessPhoneOffice};
function PhoneOffice({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneOffice=PhoneOffice;
