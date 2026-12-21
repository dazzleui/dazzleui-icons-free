const {createElement}=require("react");
const {LinearEducationDna}=require("../icons/LinearEducationDna.cjs");
const styles={linear:LinearEducationDna};
function Dna({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Dna=Dna;
