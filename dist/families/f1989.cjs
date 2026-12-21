const {createElement}=require("react");
const {LinearBuildingsTemple}=require("../icons/LinearBuildingsTemple.cjs");
const styles={linear:LinearBuildingsTemple};
function Temple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Temple=Temple;
