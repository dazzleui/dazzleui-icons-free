const {createElement}=require("react");
const {LinearEditingDistributeSpacingHorizontalAlt}=require("../icons/LinearEditingDistributeSpacingHorizontalAlt.cjs");
const styles={linear:LinearEditingDistributeSpacingHorizontalAlt};
function DistributeSpacingHorizontalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DistributeSpacingHorizontalAlt=DistributeSpacingHorizontalAlt;
