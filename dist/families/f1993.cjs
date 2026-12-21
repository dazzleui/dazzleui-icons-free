const {createElement}=require("react");
const {LinearBuildingsTentArrowsDown}=require("../icons/LinearBuildingsTentArrowsDown.cjs");
const styles={linear:LinearBuildingsTentArrowsDown};
function TentArrowsDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TentArrowsDown=TentArrowsDown;
