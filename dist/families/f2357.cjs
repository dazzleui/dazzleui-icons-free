const {createElement}=require("react");
const {LinearDevicesMobileSlash}=require("../icons/LinearDevicesMobileSlash.cjs");
const styles={linear:LinearDevicesMobileSlash};
function MobileSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileSlash=MobileSlash;
