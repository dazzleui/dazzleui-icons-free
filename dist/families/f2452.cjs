const {createElement}=require("react");
const {LinearEditingDistributeSpacingVerticalAlt}=require("../icons/LinearEditingDistributeSpacingVerticalAlt.cjs");
const styles={linear:LinearEditingDistributeSpacingVerticalAlt};
function DistributeSpacingVerticalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DistributeSpacingVerticalAlt=DistributeSpacingVerticalAlt;
