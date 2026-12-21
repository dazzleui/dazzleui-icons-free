const {createElement}=require("react");
const {LinearDevicesMobileAlt1}=require("../icons/LinearDevicesMobileAlt1.cjs");
const styles={linear:LinearDevicesMobileAlt1};
function MobileAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileAlt1=MobileAlt1;
