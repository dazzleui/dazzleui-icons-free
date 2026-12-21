const {createElement}=require("react");
const {LinearDevicesMobileCheck}=require("../icons/LinearDevicesMobileCheck.cjs");
const styles={linear:LinearDevicesMobileCheck};
function MobileCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileCheck=MobileCheck;
