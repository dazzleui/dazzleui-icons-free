const {createElement}=require("react");
const {LinearEducationAtom}=require("../icons/LinearEducationAtom.cjs");
const styles={linear:LinearEducationAtom};
function Atom({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Atom=Atom;
