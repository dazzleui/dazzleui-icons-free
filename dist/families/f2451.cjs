const {createElement}=require("react");
const {LinearEditingDistributeSpacingHorizontal}=require("../icons/LinearEditingDistributeSpacingHorizontal.cjs");
const styles={linear:LinearEditingDistributeSpacingHorizontal};
function DistributeSpacingHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DistributeSpacingHorizontal=DistributeSpacingHorizontal;
