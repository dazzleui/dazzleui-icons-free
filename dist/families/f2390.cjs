const {createElement}=require("react");
const {LinearDevicesTabletAlt2}=require("../icons/LinearDevicesTabletAlt2.cjs");
const styles={linear:LinearDevicesTabletAlt2};
function TabletAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TabletAlt2=TabletAlt2;
