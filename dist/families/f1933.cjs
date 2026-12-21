const {createElement}=require("react");
const {LinearBuildingsCastle}=require("../icons/LinearBuildingsCastle.cjs");
const styles={linear:LinearBuildingsCastle};
function Castle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Castle=Castle;
