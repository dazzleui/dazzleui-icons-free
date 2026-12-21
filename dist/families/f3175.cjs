const {createElement}=require("react");
const {LinearShapesClub}=require("../icons/LinearShapesClub.cjs");
const styles={linear:LinearShapesClub};
function Club({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Club=Club;
