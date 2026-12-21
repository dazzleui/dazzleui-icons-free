const {createElement}=require("react");
const {LinearDevicesTabletAlt1}=require("../icons/LinearDevicesTabletAlt1.cjs");
const styles={linear:LinearDevicesTabletAlt1};
function TabletAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TabletAlt1=TabletAlt1;
