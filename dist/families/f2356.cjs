const {createElement}=require("react");
const {LinearDevicesMobileDollar}=require("../icons/LinearDevicesMobileDollar.cjs");
const styles={linear:LinearDevicesMobileDollar};
function MobileDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileDollar=MobileDollar;
