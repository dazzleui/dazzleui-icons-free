const {createElement}=require("react");
const {LinearDevicesMobileAlt}=require("../icons/LinearDevicesMobileAlt.cjs");
const styles={linear:LinearDevicesMobileAlt};
function MobileAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileAlt=MobileAlt;
