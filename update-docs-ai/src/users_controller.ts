export async function createUser(req, res) {
  const existingUser = await repository.findByEmail(
    req.body.email
  );

  if (existingUser) {
    return res.status(409).json({
      error: "User already exists"
    });
  }

  const createdUser = await repository.create({
    username: req.body.username,
    email: req.body.email,
    organizationId: req.body.organizationId
  });

  return res.status(201).json({
    userId: createdUser.id,
    status: "created"
  });
}
