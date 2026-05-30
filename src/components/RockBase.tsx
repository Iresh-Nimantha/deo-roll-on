import * as THREE from "three";
import React, { createContext, useContext, useMemo } from "react";
import { useGLTF, Merged } from "@react-three/drei";
import { GLTF } from "three-stdlib";

type GLTFResult = GLTF & {
  nodes: {
    Model_material0_0: THREE.Mesh;
    Model_material0_0_1: THREE.Mesh;
    Model_material0_0_2: THREE.Mesh;
    Model_material0_0_3: THREE.Mesh;
    Model_material0_0_4: THREE.Mesh;
  };
  materials: {
    material0: THREE.MeshBasicMaterial;
  };
};

const ModelContext = createContext<any>(null);

export function Instances({ children, ...props }: any) {
  const { nodes } = useGLTF(
    "https://raw.githubusercontent.com/Iresh-Nimantha/test-img-upload/main/diaro/rock-model.glb"
  ) as unknown as GLTFResult;

  const instances = useMemo(
    () => ({
      Modelmaterial: nodes.Model_material0_0,
      Modelmaterial1: nodes.Model_material0_0_1,
      Modelmaterial2: nodes.Model_material0_0_2,
      Modelmaterial3: nodes.Model_material0_0_3,
      Modelmaterial4: nodes.Model_material0_0_4,
    }),
    [nodes]
  );

  return (
    <Merged meshes={instances} {...props}>
      {(instances) => (
        <ModelContext.Provider value={instances}>
          {children}
        </ModelContext.Provider>
      )}
    </Merged>
  );
}

export function Model(props: any) {
  const instances = useContext(ModelContext);

  return (
    <group {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group
          name="Sketchfab_model"
          rotation={[-1.614, 0.039, 0]}
        >
          <group
            name="round-boulderfbx"
            rotation={[Math.PI / 2, 0, 0]}
            scale={0.01}
          >
            <group name="RootNode">
              <group
                name="Model"
                rotation={[-2.86, -0.428, -1.272]}
                scale={100}
              >
                <instances.Modelmaterial />
                <instances.Modelmaterial1 />
                <instances.Modelmaterial2 />
                <instances.Modelmaterial3 />
                <instances.Modelmaterial4 />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload(
  "https://raw.githubusercontent.com/Iresh-Nimantha/test-img-upload/main/diaro/rock-model.glb"
);
