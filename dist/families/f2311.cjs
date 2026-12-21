const {createElement}=require("react");
const {LinearDevicesHeadphonesAlt1}=require("../icons/LinearDevicesHeadphonesAlt1.cjs");
const styles={linear:LinearDevicesHeadphonesAlt1};
function HeadphonesAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HeadphonesAlt1=HeadphonesAlt1;
