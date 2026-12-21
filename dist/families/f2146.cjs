const {createElement}=require("react");
const {LinearCodingSidebar}=require("../icons/LinearCodingSidebar.cjs");
const styles={linear:LinearCodingSidebar};
function Sidebar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Sidebar=Sidebar;
