const {createElement}=require("react");
const {LinearDevicesMobileAlt2}=require("../icons/LinearDevicesMobileAlt2.cjs");
const styles={linear:LinearDevicesMobileAlt2};
function MobileAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileAlt2=MobileAlt2;
